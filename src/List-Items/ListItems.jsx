import './ListItems.css'

export function ListItems({ listItems, setListItems, setAllItems }) {
    function deleteListItem(itemId) {
       
        setAllItems(prev => prev.filter(item => item.id !== itemId));
        setListItems(prev => prev.filter(item => item.id !== itemId));
    }

    function updateCheckedItems(itemId, checked) {
        setAllItems(items =>
            items.map(item => item.id === itemId ? { ...item, isChecked: checked } : item)
        );
        setListItems(items =>
            items.map(item => item.id === itemId ? { ...item, isChecked: checked } : item)
        );
       
    } 

    return (
        <>
            <div className="list-items">
                {
                    listItems.map((listItem) => {
                        return (
                            <div key={listItem.id} className="list-item">
                                <input
                                    type="checkbox"
                                    checked = {listItem.isChecked}
                                    onChange={(event) => updateCheckedItems(listItem.id, event.target.checked)}
                                />
                                <p>{listItem.text}</p>
                                <button
                                    className="delete-button"
                                    onClick={() => deleteListItem(listItem.id)}
                                >
                                    x
                                </button>
                            </div>
                        );
                    })
                }
            </div>
        </>
    );
}