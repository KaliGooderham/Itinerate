import { useState } from "react";

// { items: [], heading: string}
interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}
function ListGroup({ items, heading, onSelectItem }: Props) {
  // Hook
  const [selectedIndex, setSelectedIndex] = useState(-1);

  //   const message = items.length === 0 ? <p>No item found</p> : null; <-- can use with {message} within return
  //   items = [];
  //   if (items.length === 0)
  //     return (
  //       <>
  //         <h1>List</h1>
  //         <p>No Item Found</p>;
  //       </>
  //     );
  // no for loop
  // 'map' converts each item to an item of a different type
  // take each item, and convert each item to an item of a different type
  // convert to 'li' element
  //   items.map((item) => <li>{item}</li>);

  // component cannot return more than one element!
  return (
    // empty brackets tell React to use a 'Fragment': no need to import
    // {} are the only way that code can be executed in a return
    //     the expression with ? and : is a ternary operator: basically an 'if' statement in one line!
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No Item Found</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
