import { useNoteStore } from "../store"
import NotesDetails from "./NotesDetails"

export default function NotesList() {

    const notes = useNoteStore(state => state.notes)

    return (
        <div className="md:w-1/2 lg:3/5 md:h-screen overflow-y-scroll">
            {notes.length ? (
                <>
                    <h2 className="text-3xl mx-5">Listado de Notas</h2>
                    <p className='text-lg mt-5 mb-10 mx-5'>Administra tus Notas y pendientes</p>
                    {notes.map(note => (
                        <NotesDetails key={note.id} note={note} />
                    ))}
                </>
            ) : (
                <>
                    <h2 className="font-black text-3xl text-center">Aún no cuentas con notas</h2>
                    <p className="text-xl mt-5 mb-10 text-center">
                        Puedes empezar por crear una en el formulario de la izquierda {''}
                        <span className="text-indigo-600 font-bold">luego apareceran en esta sección</span>
                    </p>
                </>
            )}
        </div>
    )
}
