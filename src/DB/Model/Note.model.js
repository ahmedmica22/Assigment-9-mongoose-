// export const Note = [];
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    validate:{
        validator : function(value){
            return /[a-z]/.test(value) 
        },
        message : ' Title must be lowercase'
    }
  },
  content: {
    type: String,
    required: [true, " Content is required"],
    
},
userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, " User Id is required"],
    },
} , {
    collection: "notes",
    strict: false,
    timestamps: true
    
});

export const noteModel =
  mongoose.models.note || mongoose.model("note", noteSchema);