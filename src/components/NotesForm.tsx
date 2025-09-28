import { useForm } from 'react-hook-form'
import ErrorMessage from './ErrorMessage';
import { DraftNote } from '../types';
import { useNoteStore } from '../store';
import { useEffect } from 'react';
export default function NotesForm() {

    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<DraftNote>()

    const addNotes = useNoteStore(state => state.addNotes)
    const activeID = useNoteStore(state => state.activeID)
    const notes = useNoteStore(state => state.notes)
    const updateNotes = useNoteStore(state => state.updateNotes)

    useEffect(() => {
        if (activeID) {
            const findNote = notes.filter(note => note.id === activeID)[0]
            setValue('title', findNote.title)
            setValue('date', findNote.date)
            setValue('details', findNote.details)
        }
    }, [activeID])

    const pasoValidacion = (data: DraftNote) => {
        if (activeID) {
            updateNotes(data)
        } else {
            addNotes(data)
        }
        reset()
    }

    return (
        <div className="md:w-1/2 lg:w-2/5 mx-5">
            <h2 className="text-3xl px-5">Registra tus Notas</h2>
            <p className='text-lg mt-5 mb-10 px-5'>Administra tus notas</p>

            <form
                className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
                noValidate
                onSubmit={handleSubmit(pasoValidacion)}
            >
                <div className="mb-5">
                    <label htmlFor="name" className="text-sm uppercase font-bold">
                        Titulo
                    </label>
                    <input
                        id="title"
                        className="w-full p-3  border border-gray-100"
                        type="text"
                        placeholder="Titulo de tu nota"
                        {...register('title', {
                            required: 'El titulo es necesario'
                        })}
                    />
                    {errors.title && (
                        <ErrorMessage>{errors.title?.message as string}</ErrorMessage>
                    )}

                </div>
                <div className="mb-5">
                    <label htmlFor="date" className="text-sm uppercase font-bold">
                        Fecha de inicio
                    </label>
                    <input
                        id="date"
                        className="w-full p-3  border border-gray-100"
                        type="date"
                        {...register('date', {
                            required: 'La fecha es necesaria',
                            validate: {
                                notInPast: value => {
                                    const selectedDate = new Date(value + 'T00:00:00');
                                    const today = new Date();
                                    today.setHours(0, 0, 0, 0); // Establecer la hora a medianoche para comparar solo la fecha
                                    return selectedDate >= today ? true : 'La fecha no puede ser pasada';
                                }
                            }
                        })}
                    />
                    {errors.date && (
                        <ErrorMessage>{errors.date.message?.toString()}</ErrorMessage>
                    )}
                </div>
                <div className="mb-5">
                    <label htmlFor="symptoms" className="text-sm uppercase font-bold">
                        Detalles
                    </label>
                    <textarea
                        id="details"
                        className="w-full p-3  border border-gray-100"
                        placeholder="Agregar detalles"
                        {...register('details', {
                            required: 'Los detalles son necesarios'
                        })}
                    />
                    {errors.details && (
                        <ErrorMessage>{errors.details.message as string}</ErrorMessage>
                    )}
                </div>
                <input
                    type="submit"
                    className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
                    value='Guardar Nota'
                />
            </form>
        </div>
    )
}