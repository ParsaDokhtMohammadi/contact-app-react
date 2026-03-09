import type { contactType } from "../types/Contact.type"


const ContactsList = ({ contacts }: { contacts: Array<contactType> }) => {
    return (
        <div>
            <h3>Contacts List</h3>
            {contacts.length!==0 ?(<ul>
                {contacts.map(contact => (<li key={contact.id}>
                    <p>{contact.name} {contact.lastName}</p>
                    <p><span>email</span>{contact.email}</p>
                    <p><span>phone</span>{contact.phone}</p>
                    <button>delete</button>
                </li>))}
            </ul>) : (<p>no contacts yet</p>) }
            
        </div>
    )
}

export default ContactsList
