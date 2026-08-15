import { useEffect, useMemo, useState } from "react";
import {
  alpha,
  Box,
  Chip,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import type { Palette } from "@mui/material/styles";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";

import Layout from "../../components/Layout/Layout";
import KanbanCard from "../../components/Kanban/KanbanCard";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
} from "../../components/Common";
import api, { unwrapList, apiErrorMessage } from "../../services/api";

interface ServiceRequest {
  id: number;
  code?: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  customerId: number;
  customerName: string;
  siteId: number;
  siteName: string;
  engineerId?: number;
  engineerName?: string;
  slaDueAt?: string | null;
  slaBreached?: boolean;
  slaAtRisk?: boolean;
  overdue?: boolean;
}

type ColumnId =
  | "NEW"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CLOSED"
  | "CANCELLED";

type AccentKey = "info" | "primary" | "warning" | "success" | "error" | "secondary";

const COLUMN_CONFIG: {
  id: ColumnId;
  title: string;
  accentKey: AccentKey;
}[] = [
  { id: "NEW", title: "New", accentKey: "info" },
  { id: "ASSIGNED", title: "Assigned", accentKey: "primary" },
  { id: "IN_PROGRESS", title: "In Progress", accentKey: "warning" },
  { id: "ON_HOLD", title: "On Hold", accentKey: "secondary" },
  { id: "COMPLETED", title: "Completed", accentKey: "success" },
  { id: "CLOSED", title: "Closed", accentKey: "success" },
  { id: "CANCELLED", title: "Cancelled", accentKey: "error" },
];

function getAccentColor(palette: Palette, accentKey: AccentKey) {
  return palette[accentKey].main;
}

function getColumnId(serviceRequest: ServiceRequest): ColumnId {
  const status = (serviceRequest.status || "NEW").toUpperCase().replace(/\s+/g, "_");
  if (COLUMN_CONFIG.some((c) => c.id === status)) {
    return status as ColumnId;
  }
  return "NEW";
}

function Kanban() {
  const theme = useTheme();

  const [serviceRequests, setServiceRequests] =
    useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchServiceRequests = async (
    showLoading = true
  ) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError("");

      const response = await api.get("/work-orders", {
        params: { size: 200 },
      });

      setServiceRequests(unwrapList<ServiceRequest>(response.data));
    } catch (fetchError: any) {
      console.error(
        "Failed to fetch service requests:",
        fetchError
      );

      setError(apiErrorMessage(fetchError, "Could not connect to the backend."));
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchServiceRequests();
  }, []);

  const columns = useMemo(() => {
    const grouped: Record<ColumnId, ServiceRequest[]> = {
      NEW: [],
      ASSIGNED: [],
      IN_PROGRESS: [],
      ON_HOLD: [],
      COMPLETED: [],
      CLOSED: [],
      CANCELLED: [],
    };

    serviceRequests.forEach((serviceRequest) => {
      const columnId = getColumnId(serviceRequest);
      grouped[columnId].push(serviceRequest);
    });

    return COLUMN_CONFIG.map((column) => ({
      ...column,
      items: grouped[column.id],
    }));
  }, [serviceRequests]);

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (
      !destination ||
      (destination.droppableId === source.droppableId &&
        destination.index === source.index)
    ) {
      return;
    }

    const serviceRequestId = Number(draggableId);
    const serviceRequest = serviceRequests.find(
      (item) => item.id === serviceRequestId
    );

    if (!serviceRequest) {
      return;
    }

    const destinationStatus = destination.droppableId as ColumnId;

    if (serviceRequest.status === destinationStatus) {
      return;
    }

    setUpdating(true);
    setError("");

    try {
      await api.post(`/work-orders/${serviceRequestId}/status`, {
        status: destinationStatus,
        note: `Kanban move to ${destinationStatus}`,
      });

      await fetchServiceRequests(false);
    } catch (updateError: any) {
      setError(
        apiErrorMessage(updateError, "Failed to update work order status.")
      );
      await fetchServiceRequests(false);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Layout>
      <PageHeader
        title="Kanban Board"
        subtitle="Visualize and manage work order progress"
      />

      {error && <ErrorState message={error} />}

      {loading ? (
        <LoadingState
          message="Loading kanban board..."
          minHeight={400}
        />
      ) : serviceRequests.length === 0 ? (
        <EmptyState
          title="No work orders yet"
          description="Create work orders from the Work Orders page to see them on the board."
          minHeight={400}
        />
      ) : (
        <>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            {serviceRequests.length} work order
            {serviceRequests.length !== 1 ? "s" : ""} total
          </Typography>

          <DragDropContext onDragEnd={handleDragEnd}>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                overflowX: "auto",
                pb: 1,
                minWidth: 0,
                opacity: updating ? 0.7 : 1,
              }}
            >
              {columns.map((column) => {
                const accentColor = getAccentColor(
                  theme.palette,
                  column.accentKey
                );

                return (
                  <Box
                    key={column.id}
                    sx={{
                      flex: { md: "1 1 0" },
                      minWidth: { xs: 280, md: 240 },
                      maxWidth: { md: "none" },
                    }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        minHeight: 600,
                        borderRadius: 3,
                        border: 1,
                        borderColor: "divider",
                        bgcolor: "background.default",
                        borderTop: 3,
                        borderTopColor: accentColor,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1,
                          px: 2,
                          py: 1.5,
                          borderBottom: 1,
                          borderColor: "divider",
                          bgcolor: "background.paper",
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          component="h2"
                          sx={{
                            fontWeight: 600,
                            color: accentColor,
                          }}
                        >
                          {column.title}
                        </Typography>

                        <Chip
                          label={column.items.length}
                          size="small"
                          sx={{
                            bgcolor: alpha(accentColor, 0.12),
                            color: accentColor,
                            fontWeight: 600,
                            minWidth: 28,
                          }}
                        />
                      </Box>

                      <Droppable droppableId={column.id}>
                        {(provided, snapshot) => (
                          <Box
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            sx={{
                              flex: 1,
                              minHeight: 500,
                              p: 1.5,
                              bgcolor: snapshot.isDraggingOver
                                ? alpha(accentColor, 0.08)
                                : "transparent",
                              borderRadius: 1,
                              transition: "background-color 0.2s ease",
                            }}
                          >
                            {column.items.length === 0 && (
                              <Box
                                sx={{
                                  py: 4,
                                  textAlign: "center",
                                  color: "text.secondary",
                                  border: 1,
                                  borderStyle: "dashed",
                                  borderColor: snapshot.isDraggingOver
                                    ? accentColor
                                    : "divider",
                                  borderRadius: 2,
                                  mb: 1,
                                }}
                              >
                                <Typography variant="body2">
                                  No work orders in this stage
                                </Typography>
                              </Box>
                            )}

                            {column.items.map((item, index) => (
                              <Draggable
                                key={item.id}
                                draggableId={String(item.id)}
                                index={index}
                                isDragDisabled={updating}
                              >
                                {(dragProvided, dragSnapshot) => (
                                  <Box
                                    ref={dragProvided.innerRef}
                                    {...dragProvided.draggableProps}
                                    {...dragProvided.dragHandleProps}
                                  >
                                    <KanbanCard
                                      title={item.title}
                                      code={item.code}
                                      customer={item.customerName}
                                      site={item.siteName}
                                      technician={
                                        item.engineerName ||
                                        "Unassigned"
                                      }
                                      priority={item.priority}
                                      slaDueAt={item.slaDueAt}
                                      slaBreached={item.slaBreached}
                                      slaAtRisk={item.slaAtRisk}
                                      overdue={item.overdue}
                                      isDragging={
                                        dragSnapshot.isDragging
                                      }
                                    />
                                  </Box>
                                )}
                              </Draggable>
                            ))}

                            {provided.placeholder}
                          </Box>
                        )}
                      </Droppable>
                    </Paper>
                  </Box>
                );
              })}
            </Box>
          </DragDropContext>
        </>
      )}
    </Layout>
  );
}

export default Kanban;
