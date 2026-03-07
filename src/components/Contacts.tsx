import { useState } from "react"

type contactType = {
    name:string,
    lastName:string,
    email:string,
    phone:string
}

const Contacts = () => {
    const [contact , setContact] = useState<contactType>({
        name:"",
        lastName:"",
        email:"",
        phone:""
    })

    const changeHandler = (e:any) => {
        const name = e.target.name
        const value = e.target.value
        setContact(contact=>({...contact,[name]:value}))
    }
    const addHandler = () => {
        console.log(contact);
        
    }
    return (
        <div>
            <div>
                <input type="text" name="name"  placeholder="name" value={contact.name}  onChange={changeHandler}/>
                <input type="text" name="lastName" placeholder="last name" value={contact.lastName}  onChange={changeHandler}/>
                <input type="email" name="email" placeholder="email" value={contact.email} onChange={changeHandler}/>
                <input type="number" name="phone" placeholder="phone number" value={contact.phone} onChange={changeHandler}/>
                <button onClick={addHandler}>add contact</button>
            </div>
        </div>
    )

}

export default Contacts
