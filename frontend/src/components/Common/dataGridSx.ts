export const dataGridSx = {
  border: "none",
  minWidth: 720,
  "& .MuiDataGrid-columnHeaders": {
    bgcolor: "background.default",
    borderBottom: 1,
    borderColor: "divider",
    fontWeight: 600,
  },
  "& .MuiDataGrid-row": {
    minHeight: 52,
  },
  "& .MuiDataGrid-row:hover": {
    bgcolor: "action.hover",
  },
  "& .MuiDataGrid-cell": {
    borderColor: "divider",
    display: "flex",
    alignItems: "center",
  },
  "& .MuiDataGrid-footerContainer": {
    borderTop: 1,
    borderColor: "divider",
  },
};
