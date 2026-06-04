import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Drawer,
  Grid,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
//アイコン
import NotesIcon from "@mui/icons-material/Notes";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import DailySummary from "./dailySummary";
import { TransactionWithCategory } from "@/app/types";
import { formatCurrency } from "@/app/utils/formatting";
import IconComponents from "./iconComponents";

type TransactionProps = {
  currentDay: string | null;
  dailyTransactions: TransactionWithCategory[];
  setIsFormOpen: (open: boolean) => void;
  handleSelectTransaction: (transaction: TransactionWithCategory) => void;
};

const TransactionMenu = ({
  currentDay,
  dailyTransactions,
  setIsFormOpen,
  handleSelectTransaction,
}: TransactionProps) => {
  const menuDrawerWidth = 320;

  return (
    <Drawer
      sx={{
        width: menuDrawerWidth,
        "& .MuiDrawer-paper": {
          width: menuDrawerWidth,
          boxSizing: "border-box",
          p: 2,
          top: 64,
          height: `calc(100% - 64px)`, // AppBarの高さを引いたビューポートの高さ
        },
      }}
      variant={"permanent"}
      anchor={"right"}
    >
      <Stack sx={{ height: "100%" }} spacing={2}>
        <Typography fontWeight={"fontWeightBold"}>{currentDay}</Typography>
        <DailySummary dailyTransactions={dailyTransactions} />
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 1,
          }}
        >
          {/* 左側のメモアイコンとテキスト */}
          <Box display="flex" alignItems="center">
            <NotesIcon sx={{ mr: 1 }} />
            <Typography variant="body1">Contents</Typography>
          </Box>
          {/* 右側の追加ボタン */}
          <Button
            onClick={() => setIsFormOpen(true)}
            startIcon={<AddCircleIcon />}
            color="primary"
          >
            Add Details
          </Button>
        </Box>
        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
          <List aria-label="Transaction history">
            <Stack spacing={2}>
              {dailyTransactions?.map((transaction) => (
                <ListItem disablePadding key={transaction.id}>
                  <Card
                    sx={{
                      width: "100%",
                      backgroundColor:
                        transaction.type === "income"
                          ? (theme) => theme.palette.incomeColor.light
                          : (theme) => theme.palette.expenseColor.light,
                    }}
                    onClick={() => handleSelectTransaction(transaction)}
                  >
                    <CardActionArea>
                      <CardContent>
                        <Grid
                          container
                          spacing={1}
                          alignItems="center"
                          wrap="nowrap"
                        >
                          {/* Icon */}
                          <Grid>
                            {
                              IconComponents[
                                transaction?.categories?.name ?? "Uncategorized"
                              ]
                            }
                          </Grid>

                          {/* Main Content */}
                          <Grid sx={{ minWidth: 0, flex: 1 }}>
                            {/* Category */}
                            <Typography
                              variant="body2"
                              noWrap
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.95rem",
                                lineHeight: 1.2,
                              }}
                            >
                              {transaction?.categories?.name ?? "Uncategorized"}
                            </Typography>

                            {/* Description */}
                            <Typography
                              variant="caption"
                              noWrap
                              color="text.secondary"
                              sx={{
                                fontSize: "0.75rem",
                              }}
                            >
                              {transaction.content}
                            </Typography>
                          </Grid>

                          {/* Amount */}
                          <Grid>
                            <Typography
                              textAlign="right"
                              sx={{
                                fontWeight: 700,
                                fontSize: "1rem",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {formatCurrency(transaction.amount)}
                            </Typography>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </ListItem>
              ))}
            </Stack>
          </List>
        </Box>
      </Stack>
    </Drawer>
  );
};
export default TransactionMenu;
