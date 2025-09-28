export type Note = {
    id:string
    title:string,
    date:Date,
    details:string
}

export type DraftNote = Omit<Note,'id'>
