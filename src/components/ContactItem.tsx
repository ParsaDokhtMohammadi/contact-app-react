
import type { contactType } from '../types/Contact.type'

const ContactItem = ({ contact , deleteHandler }: { contact: contactType , deleteHandler:Function}) => {
    return (
        <li>
            <p>{contact.name} {contact.lastName}</p>
            <p><span>email </span>{contact.email}</p>
            <p><span>phone </span>{contact.phone}</p>
            <button onClick={()=>deleteHandler(contact.id)}>delete</button>
        </li>
    )
}

export default ContactItem
