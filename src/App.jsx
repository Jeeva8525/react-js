import { useEffect, useState } from 'react';
import './App.css'
import { ListInput } from './Input-Section/ListInput';
import { ListItems } from './List-Items/ListItems';
function App() {
	const oldList = JSON.parse(localStorage.getItem('itemsList'))
	const [listItems, setListItems] = useState(
		oldList
		||
		[]
	);
	const [allItems, setAllItems] = useState(
		oldList
		||
		[]
	)

	useEffect(()=>{
		localStorage.setItem('itemsList',JSON.stringify(allItems));
	},[allItems])
	return (
		<>
			<p className="heading">Habit Tracker</p>
			<div className='to-do-container'>
				<ListInput
					setListItems={setListItems}
					allItems={allItems}
					setAllItems={setAllItems}
				/>
				<ListItems
					listItems={listItems}
					setListItems={setListItems}
					allItems={allItems}
					setAllItems={setAllItems}
				/>
			</div>
		</>
	)
}

export default App
