"use client";

import { alpha, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState, useMemo } from "react";
import { TransactionWithCategory } from "@/app/types";
import { calculateSummary } from "@/app/utils/financialCalculations";
import { Grid, TableSortLabel } from "@mui/material";
import { formatCurrency } from "@/app/utils/formatting";
import IconComponents from "./iconComponents";

type Order = "asc" | "desc";

function getDateComparator<Key extends keyof any>(order: Order, orderBy: Key) {
  return (a: Record<Key, string>, b: Record<Key, string>) => {
    const timeA = new Date(a[orderBy]).getTime();
    const timeB = new Date(b[orderBy]).getTime();

    return order === "asc" ? timeA - timeB : timeB - timeA;
  };
}

interface TransactionTableHeadProps {
  numSelected: number;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  rowCount: number;
  order: Order;
  orderBy: string;
  onRequestSort: (event: React.MouseEvent<unknown>) => void;
}

function TransactionTableHead(props: TransactionTableHeadProps) {
  const {
    onSelectAllClick,
    numSelected,
    rowCount,
    order,
    orderBy,
    onRequestSort,
  } = props;

  const createSortHandler = () => (event: React.MouseEvent<unknown>) => {
    onRequestSort(event);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
          />
        </TableCell>

        <TableCell sx={{ width: "25%" }} sortDirection={order}>
          <TableSortLabel
            active
            direction={order}
            onClick={createSortHandler()}
          >
            Date
          </TableSortLabel>
        </TableCell>

        <TableCell sx={{ width: "25%" }}>Category</TableCell>
        <TableCell sx={{ width: "25%" }}>Amount</TableCell>
        <TableCell sx={{ width: "25%" }}>Description</TableCell>
      </TableRow>
    </TableHead>
  );
}
interface TransactionTableToolbarProps {
  numSelected: number;
  onDeleteSelected: () => Promise<void>;
}
function TransactionTableToolbar(props: TransactionTableToolbarProps) {
  const { numSelected, onDeleteSelected } = props;
  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity,
            ),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: "1 1 100%" }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          sx={{ flex: "1 1 100%" }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Monthly Finances
        </Typography>
      )}
      {numSelected > 0 && (
        <Tooltip title="Delete">
          <IconButton onClick={onDeleteSelected}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
}

interface TransactionTableProps {
  monthlyTransactions: TransactionWithCategory[];
  onDeleteTransaction: (id: string | readonly string[]) => Promise<void>;
}

function FinancialItem({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <Grid sx={{ textAlign: "center" }} size={4}>
      <Typography variant="subtitle1">{title}</Typography>
      <Typography
        fontWeight={"fontWeightBold"}
        sx={{ color: color, wordBreak: "break-word" }}
      >
        {formatCurrency(value)}
      </Typography>
    </Grid>
  );
}

export function TransactionTable({
  monthlyTransactions,
  onDeleteTransaction,
}: TransactionTableProps) {
  const theme = useTheme();
  const [order, setOrder] = useState<Order>("asc");
  const [selected, setSelected] = useState<string | readonly string[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { income, expense, balance } = calculateSummary(monthlyTransactions);

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = monthlyTransactions.map((n) => n.id);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleRequestSort = (event: React.MouseEvent<unknown>) => {
    const isAsc = order === "asc";
    setOrder(isAsc ? "desc" : "asc");
  };

  const handleClick = (event: React.MouseEvent<unknown>, id: string) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected: readonly string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1),
      );
    }
    setSelected(newSelected);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDeleteSelected = async () => {
    if (confirm("Delete selected transactions?")) {
      await onDeleteTransaction(Array.isArray(selected) ? selected : [selected]);

      setSelected([]);
    }
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - monthlyTransactions.length)
      : 0;

  const visibleRows = useMemo(
    () =>
      [...monthlyTransactions]
        .sort(getDateComparator(order, "date"))
        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, monthlyTransactions, order],
  );

  return (
    <Box sx={{ width: "100%" }}>
      <Paper sx={{ width: "100%", mb: 2 }}>
        {/* 上部のサマリー */}
        <Grid
          container
          sx={{
            display: "flex",
            justifyContent: "space-between",
            p: 2,
            borderBottom: "1px solid #eee",
          }}
        >
          <FinancialItem
            title="Income"
            value={income}
            color={theme.palette.incomeColor.main}
          />
          <FinancialItem
            title="Expense"
            value={expense}
            color={theme.palette.expenseColor.main}
          />
          <FinancialItem
            title="Balance"
            value={balance}
            color={theme.palette.balanceColor.main}
          />
        </Grid>

        <TransactionTableToolbar
          numSelected={selected.length}
          onDeleteSelected={handleDeleteSelected}
        />

        {/* TableHead は外に出す */}
        <Table sx={{ minWidth: 750 }}>
          <TransactionTableHead
            numSelected={selected.length}
            onSelectAllClick={handleSelectAllClick}
            rowCount={monthlyTransactions.length}
            onRequestSort={handleRequestSort}
            order={order}
            orderBy="date"
          />
        </Table>

        {/* TableBody だけスクロール */}
        <TableContainer
          sx={{
            maxHeight: 300,
            overflowY: "auto",
          }}
        >
          <Table sx={{ minWidth: 750 }}>
            <TableBody>
              {visibleRows.map((transaction, index) => {
                const isItemSelected = selected.includes(transaction.id);
                const labelId = `transaction-table-checkbox-${index}`;

                return (
                  <TableRow
                    hover
                    onClick={(event) => handleClick(event, transaction.id)}
                    role="checkbox"
                    aria-checked={isItemSelected}
                    tabIndex={-1}
                    key={transaction.id}
                    selected={isItemSelected}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isItemSelected}
                        inputProps={{ "aria-labelledby": labelId }}
                      />
                    </TableCell>
                    <TableCell sx={{ width: "25%" }}>
                      {transaction.date}
                    </TableCell>
                    <TableCell sx={{ width: "25%" }}>
                      {
                        IconComponents[
                          transaction?.categories?.name ?? "Uncategorized"
                        ]
                      }
                      {transaction.categories?.name || "Uncategorized"}
                    </TableCell>
                    <TableCell sx={{ width: "25%" }}>
                      {formatCurrency(transaction.amount)}
                    </TableCell>
                    <TableCell sx={{ width: "25%" }}>
                      {transaction.content}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={monthlyTransactions.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
}
