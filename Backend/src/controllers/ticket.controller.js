import Ticket from "../models/Ticket.model.js";

// ✅ Obtener todos los tickets
export const getTickets = async (req, res, next) => {
  try {
    const { status, priority, assignedTo, unassigned, mine } = req.query;
    const filters = {};

    // Filtros generales
    if (status) filters.status = status;
    if (priority) filters.priority = priority;

    if (unassigned === "true") {
      filters.assignedTo = null;
    }

    // 👇 SOLO si hay usuario autenticado
    if (req.user) {
      const { role, id: userId } = req.user;

      // Admin puede filtrar por usuario
      if (role === "admin" && assignedTo) {
        filters.assignedTo = assignedTo;
      }

      // User puede pedir solo los suyos
      if (role === "user" && mine === "true") {
        filters.assignedTo = userId;
      }
    }

    const tickets = await Ticket.find(filters)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    next(error);
  }
};

// ✅ Obtener ticket por ID
export const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({ message: "Ticket no encontrado" });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(400).json({ message: "ID inválido", error });
  }
};

// ✅ Crear ticket
export const createTicket = async (req, res, next) => {
  try {
    const ticket = new Ticket({
      ...req.body,
      createdBy: req.user.id,
    });

    const saved = await ticket.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

// ✅ Actualizar ticket
export const updateTicket = async (req, res, next) => {
  try {
    const { status } = req.body;

    const updateData = { ...req.body };

    if (status === "closed") {
      updateData.closedAt = new Date();
    }

    const ticket = await Ticket.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    res.json(ticket);
  } catch (error) {
    next(error);
  }
};

// ✅ Eliminar ticket
export const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTicket = await Ticket.findByIdAndDelete(id);

    if (!deletedTicket) {
      return res.status(404).json({ message: "Ticket no encontrado" });
    }

    res.status(200).json({ message: "Ticket eliminado correctamente" });
  } catch (error) {
    res.status(400).json({
      message: "Error al eliminar ticket",
      error,
    });
  }
};
