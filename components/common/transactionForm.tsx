"use client";

import {
  Box,
  Button,
  ButtonGroup,
  FormControl,
  FormHelperText,
  IconButton,
  InputLabel,
  ListItemIcon,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Controller } from "react-hook-form";
import { useTransactionForm } from "@/app/hooks/useTransactionForm";
import { Category, TransactionWithCategory } from "@/app/types";

interface TransactionFormProps {
  isFormOpen: boolean;
  onCloseForm: () => void;
  currentDay: string;
  categories: Category[];
  onSaved?: () => void;
  selectedTransaction: TransactionWithCategory | null;
  setSelectedTransaction: (transaction: TransactionWithCategory | null) => void;
  onDeleteTransaction: (id: string | readonly string[]) => void;
}
const TransactionForm = ({
  isFormOpen,
  onCloseForm,
  currentDay,
  categories,
  onSaved,
  selectedTransaction,
  setSelectedTransaction,
  onDeleteTransaction,
}: TransactionFormProps) => {
  const formWidth = 320;

  const {
    control,
    handleSubmit,
    errors,
    watch,
    isSaving,
    incomeCategories,
    expenseCategories,
    onSubmit,
    deleteTransaction,
    resetTypeAndFields,
  } = useTransactionForm(
    currentDay,
    categories,
    selectedTransaction,
    onSaved,
    onDeleteTransaction,
    setSelectedTransaction
  );

  const currentType = watch("type");

  return (
    <Box
      sx={{
        position: "fixed",
        top: 64,
        right: isFormOpen ? formWidth : "-2%",
        width: formWidth,
        height: "100%",
        bgcolor: "background.paper",
        zIndex: (theme) => theme.zIndex.drawer - 1,
        transition: (theme) =>
          theme.transitions.create("right", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        p: 2,
        boxSizing: "border-box",
        boxShadow: "0px 0px 15px -5px #777777",
      }}
    >
      {/* ヘッダー */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h6">Input</Typography>
        <IconButton onClick={onCloseForm}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* フォーム */}
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          {/* 収支切り替え */}
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <ButtonGroup fullWidth>
                <Button
                  variant={field.value === "expense" ? "contained" : "outlined"}
                  color="error"
                  onClick={() => resetTypeAndFields("expense")}
                >
                  Expense
                </Button>

                <Button
                  variant={field.value === "income" ? "contained" : "outlined"}
                  onClick={() => resetTypeAndFields("income")}
                >
                  Income
                </Button>
              </ButtonGroup>
            )}
          />

          {/* 日付 */}
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                disabled
              />
            )}
          />

          {/* カテゴリ */}
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <FormControl
                fullWidth
                variant="outlined"
                error={!!errors.category}
              >
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  label="Category"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  inputRef={field.ref}
                >
                  <MenuItem value="">
                    <em>Select a category</em>
                  </MenuItem>

                  {(currentType === "expense"
                    ? expenseCategories
                    : incomeCategories
                  ).map((category) => (
                    <MenuItem key={category.label} value={category.label}>
                      <ListItemIcon>{category.icon}</ListItemIcon>
                      {category.label}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>{errors.category?.message}</FormHelperText>
              </FormControl>
            )}
          />

          {/* 金額 */}
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Amount"
                type="number"
                value={field.value === 0 ? "" : field.value}
                error={!!errors.amount}
                helperText={errors.amount?.message}
                onChange={(e) => {
                  const newValue = parseInt(e.target.value, 10) || 0;
                  field.onChange(newValue);
                }}
              />
            )}
          />

          {/* 内容 */}
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Content"
                type="text"
                error={!!errors.content}
                helperText={errors.content?.message}
              />
            )}
          />

          {/* 保存 */}
          <Button
            type="submit"
            variant="contained"
            color={currentType === "income" ? "primary" : "error"}
            fullWidth
            disabled={isSaving}
          >
            {selectedTransaction ? "Update" : "Save"}
          </Button>

          {/* 削除 */}
          {selectedTransaction && (
            <Button
              variant="outlined"
              color="secondary"
              fullWidth
              onClick={deleteTransaction}
            >
              Delete
            </Button>
          )}
        </Stack>
      </Box>
    </Box>
  );
};

export default TransactionForm;
