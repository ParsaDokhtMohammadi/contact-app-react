import type { contactType } from "../types/Contact.type"
import ContactItem from "./ContactItem"
import styles from "./contactsList.module.css"

const ContactsList = ({ contacts , deleteHandler}: { contacts: Array<contactType>,deleteHandler:Function }) => {
    return (
        <div className={styles.container}>
            <h3>Contacts List</h3>
            {contacts.length!==0 ?(<ul className={styles.contacts}>
                {contacts.map(contact => (<ContactItem key={contact.id} contact={contact} deleteHandler={deleteHandler}/>))}
            </ul>) : (<p className={styles.message}>no contacts yet</p>) }
            
        </div>
    )
}

export default ContactsList
