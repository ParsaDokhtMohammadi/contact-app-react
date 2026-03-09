
import type { contactType } from '../types/Contact.type'

const ContactItem = ({ contact }: { contact: contactType }) => {
    return (
        <li>
            <p>{contact.name} {contact.lastName}</p>
            <p><span>email</span>{contact.email}</p>
            <p><span>phone</span>{contact.phone}</p>
            <button>delete</button>
        </li>
    )
}

export default ContactItem
