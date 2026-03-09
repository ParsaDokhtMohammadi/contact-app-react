import type { contactType } from "../types/Contact.type"
import ContactItem from "./ContactItem"


const ContactsList = ({ contacts , deleteHandler}: { contacts: Array<contactType>,deleteHandler:Function }) => {
    return (
        <div>
            <h3>Contacts List</h3>
            {contacts.length!==0 ?(<ul>
                {contacts.map(contact => (<ContactItem key={contact.id} contact={contact} deleteHandler={deleteHandler}/>))}
            </ul>) : (<p>no contacts yet</p>) }
            
        </div>
    )
}

export default ContactsList
