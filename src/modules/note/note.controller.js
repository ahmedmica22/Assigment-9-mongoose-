import Router from "express";
import { auth } from "../../middleWare/auth.middleware.js";
import {
  createNote,
  replacedNote,
  updatedNote,
  getAllAndUpdate,
  deletedNote,
  reteieveAll,
  deleteAllnotes,
  getNoteById,
  getNoteByContent,
  getAllUserNotes,
  getNotesWithAggregate,
} from "./note.service.js";

const router = Router();

// Q1
router.post("/create", auth, async (req, res, next) => {
  const { title, content } = req.body;

  const userId = req.user.userId;
  const result = await createNote({ ...req.body, userId });
  return res.status(201).json({ message: "Done", result });
});
// Q2
router.patch("/update/:noteId", auth, async (req, res, next) => {
  const result = await updatedNote({
    ...req.params,
    ownerId: req.user.userId,
    updateData: req.body,
  });
  return res.status(200).json({ message: "Done", result });
});
// Q3
router.put("/replace/:noteId", auth, async (req, res, next) => {
  const result = await replacedNote({
    ...req.params,
    ownerId: req.user.userId,
    updatedData: req.body,
  });
  return res.status(200).json({ message: "Done", result });
});
// Q4
router.patch("/all", auth, async (req, res, next) => {
  const result = await getAllAndUpdate({
    ownerId: req.user.userId,
    newTitle: req.body.title,
  });

  return res
    .status(200)
    .json({ message: "All notes updates successfuly", result });
});
// Q5
router.delete("/:noteId", auth, async (req, res, next) => {
  const result = await deletedNote({
    noteId: req.params.noteId,
    ownerId: req.user.userId,
  });
  return res.status(200).json({ message: "Done", result });
});
// Q6
router.get("/paginate-sort", auth, async (req, res, next) => {
  const result = await reteieveAll({
    ownerId: req.user.userId,
    page: req.query.page,
    limit: req.query.limit,
  });
  return res.status(200).json({ message: "Done", result });
});
// Q8
router.get("/notes-by-content", auth, async (req, res, next) => {
  const result = await getNoteByContent({
    ownerId: req.user.userId,
    content: req.query.content,
  });
  return res.status(200).json({ message: "Done", result });
});

//Q9
router.get("/note-with-user", auth, async (req, res, next) => {
  const result = await getAllUserNotes({
    ownerId: req.user.userId,
  });
  return res.status(200).json({ message: "Done", result });
});
// Q12
router.get("/aggregate", auth, async (req, res, next) => {
  const result = await getNotesWithAggregate({
    ownerId: req.user.userId,
    searchTitle: req.query.title 
  });

  return res.status(200).json({ message: "Done", result });
});

// Q7
router.get("/:noteId", auth, async (req, res, next) => {
  const result = await getNoteById({
    ownerId: req.user.userId,
    noteId: req.params.noteId,
  });
  return res.status(200).json({ message: "Done", result });
});


// Q11 deleteAll
router.delete("/", auth, async (req, res, next) => {
  const result = await deleteAllnotes({
    ownerId: req.user.userId,
  });
  return res.status(200).json({ message: "All notes deleted", result });
});

export default router;
