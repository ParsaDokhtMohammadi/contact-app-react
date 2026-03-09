import type { contactType } from '../types/Contact.type'
import styles from "./ContacItem.module.css"

const ContactItem = ({ contact , deleteHandler }: { contact: contactType , deleteHandler:Function}) => {
    return (
        <li className={styles.item}>
            <p>{contact.name} {contact.lastName}</p>
            <p>{contact.email}</p>
            <p>{contact.phone}</p>
            <button onClick={()=>deleteHandler(contact.id)}>delete</button>
        </li>
    )
}

export default ContactItem
