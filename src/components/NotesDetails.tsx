import { useNoteStore } from "../store";
import { Note } from "../types"
import NotesDetailItem from "./NotesDetailItem"
import { CiEdit, CiTrash } from "react-icons/ci";
import { PiRobotThin } from "react-icons/pi";
import { CiClock2 } from "react-icons/ci";

type NotesDetailsProps = {
    note: Note
}
export default function NotesDetails({ note }: NotesDetailsProps) {

    const deleteNote = useNoteStore(state => state.deleteNote)
    const getNotes = useNoteStore(state => state.getNotes)

    return (
        <div className="mx-5 my-10 px-10 py-10 bg-white shadow-md rounded-3xl flex relative">
            <div>
                <div className="text-7xl mb-3">
                    <NotesDetailItem label='' data={note.title} />
                </div>
                <div className="text-lg text-bold w-11/12 mb-3">
                    <NotesDetailItem label='' data={note.details} />
                </div>
                <div className="bg-white border-solid border-2 border-indigo-600 w-36 flex items-center justify-center gap-2  py-1 rounded-3xl mt-8">
                    <CiClock2 />
                    <NotesDetailItem label='' data={note.date.toString()} />
                </div>
            </div>
            <div className="pt-10 absolute right-0 bottom-0">
                <div className="gap-3 flex flex-col items-center">
                    <button className="rounded-full text-black bg-white px-2 py-2 text-4xl hover:bg-indigo-600 hover:text-white" onClick={() => deleteNote(note.id)}>
                        <CiTrash />
                    </button>
                    <button className="rounded-full text-black bg-white px-2 py-2 text-4xl hover:bg-indigo-600 hover:text-white">
                        <PiRobotThin />
                    </button>
                    <button className="rounded-full text-black bg-white px-6 py-6  text-4xl hover:bg-indigo-600 hover:text-white border-8 border-white"
                        onClick={() => getNotes(note.id)}
                    >
                        <CiEdit />
                    </button>
                </div>
            </div>
        </div>
    )
}
