import { create } from 'zustand'
import { devtools,persist } from 'zustand/middleware'
import { DraftNote, Note } from './types'
import { v4 as uuidv4 } from 'uuid'
export type NoteState = {
    notes: Note[],
    activeID: Note['id'],
    addNotes: (data: DraftNote) => void,
    deleteNote: (id: Note['id']) => void,
    getNotes: (id: Note['id']) => void,
    updateNotes: (data: DraftNote) => void
}

const createNotes = (note: DraftNote): Note => {
    return { ...note, id: uuidv4() }
}


export const useNoteStore = create<NoteState>()(
    devtools(persist((set) => ({
        notes: [],
        activeID: '',
        addNotes: (data) => {
            const newNote = createNotes(data)
            set((state) => ({
                notes: [...state.notes, newNote]
            }))
        },
        deleteNote: (id) => {
            set((state) => ({
                notes: state.notes.filter(note => note.id !== id)
            }))
        },
        getNotes: (id) => {
            set(() => ({
                activeID: id
            }))
        },
        updateNotes: (data) => {
            set((state) => ({
                notes: state.notes.map(note => note.id === state.activeID ? { id: state.activeID, ...data} : note),
                activeID:''
            }))
        }
    }),{name: 'notes'}
    )))