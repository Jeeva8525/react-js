import { useRef, useState } from "react";
import './ListInput.css'

export function ListInput({ setListItems, allItems, setAllItems }) {

    const [inputText, setInputText] = useState("");
    const inputTextRef = useRef(null)
    const [choosenFilter,setChoosenFilter] = useState("all")

    function saveInputText() {
        setInputText(inputTextRef.current.value);
    }

    function addListItem() {
        const tempId = crypto.randomUUID()
        const itemObject = {
            text: inputText,
            isChecked: false,
            id: tempId
        }

        setAllItems([
            ...allItems,
            itemObject
        ]);

        setListItems([
            ...allItems,
            itemObject
        ]);

        clearInputText();
    }

    function clearInputText() {
        setInputText("");
    }

    function checkKey(event){
        if(event.key === "Enter"){
            addListItem()
        }
    }

    function showCheckedItems() {
        setChoosenFilter("checked");
        setListItems(
            allItems.filter((item) => {
                return item.isChecked;
            })
        )
    }

    function showUncheckedItems() {
        setChoosenFilter("unchecked");
        setListItems(
            allItems.filter((item) => {
                return !item.isChecked;
            })
        )
    }

    function showAllItems() {
        setChoosenFilter("all");
        setListItems(allItems)
    }

    return (
        <>
            <div className="input-container">
                <input
                    className="input-box"
                    onChange={saveInputText}
                    onKeyDown={checkKey}
                    ref={inputTextRef}
                    value={inputText}
                />
                <button onClick={addListItem} >Add</button>
            </div>
            <div className="filter-outer-container">
                <div className="filter-container">
                    <button 
                        onClick={showAllItems}
                        className={choosenFilter==='all' ? "filter-option-selected" : "filter-option-not-selected"}
                    >
                    All
                    </button>

                    <button 
                        onClick={showCheckedItems}
                        className={choosenFilter==='checked' ? "filter-option-selected" : "filter-option-not-selected"}
                    >
                    Completed
                    </button>
                    
                    <button 
                        onClick={showUncheckedItems}
                        className={choosenFilter==='unchecked' ? "filter-option-selected" : "filter-option-not-selected"}
                    >
                    Not Completed
                    </button>
                </div>
            </div>
        </>

    );
}