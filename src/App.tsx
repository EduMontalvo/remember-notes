import NotesForm from "./components/NotesForm"
import NotesList from "./components/NotesList"

function App() {

  return (
    <>
      <div>
        <h1 className="text-4xl py-12 px-10">Notes <span className="text-blue-700 font-black">v1.0</span></h1>
      </div>
      <div className="md:flex">
        <NotesForm/>
        <NotesList/>
      </div>
    </>
  )
}

export default App
