type NotesDetailItemProps = {
    label: string,
    data: string
}

export default function NotesDetailItem({ label, data }: NotesDetailItemProps) {
    return (
        <p className="font-bold text-gray-700 uppercase">{label} {''}
            <span className="font-normal normal-case">{data}</span>
        </p>
    )
}
