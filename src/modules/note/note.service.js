import mongoose from "mongoose";
import { noteModel } from "../../DB/Model/Note.model.js";

export const createNote = async (inputs) => {
  const note = await noteModel.create(inputs);
  return note;
};

export const updatedNote = async (inputs) => {
  const { noteId, ownerId, updateData } = inputs;
  const updatedNote = await noteModel.findOneAndUpdate(
    { _id: noteId, userId: ownerId },
    updateData,
    { new: true },
  );
  if (!updatedNote) {
    throw new Error("Note not found or unauthorized");
  }
  return updatedNote;
};

export const replacedNote = async (inputs) => {
  const { noteId, ownerId, updatedData } = inputs;
  const result = await noteModel.findOneAndReplace(
    { _id: noteId, userId: ownerId },
    { ...updatedData, userId: ownerId },
    { new: true, runValidators: true },
  );
  if (!result) {
    throw new Error("Note not found or unauthorized");
  }
  return result;
};

export const getAllAndUpdate = async (inputs) => {
  const { ownerId, newTitle } = inputs;
  const UpdatedNotes = await noteModel.updateMany(
    { userId: ownerId },
    { title: newTitle },
    { runValidators: true },
  );
  if (UpdatedNotes.modifiedCount === 0) {
    throw new Error("No notes found for this user to update");
  }
  return UpdatedNotes;
};

export const deletedNote = async (inputs) => {
  const { ownerId, noteId } = inputs;
  const deletedNote = await noteModel.findOneAndDelete({
    _id: noteId,
    userId: ownerId,
  });
  if (!deletedNote) {
    throw new Error("note not found or unauthorized to delete");
  }
  return deletedNote;
};
export const reteieveAll = async (inputs) => {
  const { ownerId, page = 1, limit = 3 } = inputs;
  const pageNumber = parseInt(page);
  const limitNumber = parseInt(limit);
  const skip = (pageNumber - 1) * limitNumber;
  const retrieveAll = await noteModel
    .find({ userId: ownerId })
    .sort({ createdAt: -1 })
    .limit(limitNumber);
  return retrieveAll;
};

export const getNoteById = async (inputs) => {
  const { noteId, ownerId } = inputs;
  const getById = await noteModel.findOne({ _id: noteId, userId: ownerId });
  if (!getById) {
    throw new Error("Note not found or unauthorized");
  }
  return getById;
};

export const getNoteByContent = async (inputs) => {
  const { content, ownerId } = inputs;
  const note = await noteModel.findOne({ content, userId: ownerId });

  if (!note) {
    throw new Error("Note not found");
  }
  return note;
};

// Q11 Delete
export const deleteAllnotes = async (inputs) => {
  const { ownerId } = inputs;
  const deleteAll = await noteModel.deleteMany({ userId: ownerId });
  if (deleteAll.deletedCount === 0) {
    throw new Error("No notes found or unauthorized to delete");
  }
  return deleteAll;
};

export const getAllUserNotes = async (inputs) => {
  const { ownerId } = inputs;
  const notes = await noteModel
    .find({ userId: ownerId })
    .select("title userId createdAt")
    .populate({
      path: "userId",
      select: "email -_id",
    });

  if (notes.length === 0) {
    throw new Error("No notes found for this user");
  }

  return notes;
};

export const getNotesWithAggregate = async (inputs) => {
  const { ownerId, searchTitle } = inputs;

  const notes = await noteModel.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(ownerId),

        title: { $regex: searchTitle || "", $options: "i" },
      },
    },

    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "User",
      },
    },

    { $unwind: "$User" },

    {
      $project: {
        _id: 0,
        title: 1,
        userId: 1,
        createdAt: 1,
        "User.name": 1,
        "User.email": 1,
      },
    },
  ]);

  return notes;
};
