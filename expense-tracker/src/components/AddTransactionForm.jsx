import React, {useState, useContext} from 'react';
import { GlobalContext } from '../context/GlobalState';

export const AddTransactionForm = () => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState(0);

    const {AddTransactionForm} = useContext(GlobalContext);

    const onSubmit = e => {
        e.preventDefault();

        const newTransaction = {
            id: Math.floor(Math.random() * 10000000000),
            text,
            amount
        }

        AddTransactionForm(newTransaction);
    }

  return (
    <>
        <h3>Add new transaction</h3>
        <form onSubmit={onSubmit}>
            <div className='form-control'>
                <label htmlFor='text'>Text</label>
                <input type='text' value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter text...' />
            </div>
            <div className='form-control'>
                <label htmlFor='amount'>
                    Amount <br />
                    (negative - expense, positive - income)
                </label>
                <input type='number' value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Enter amount...' />
            </div>
            <div className='btn'>
                <label htmlFor='text'>Add Transaction</label>
            </div>
        </form>
    </>
  )
}

export default AddTransactionForm
