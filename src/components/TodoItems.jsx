import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
const TodoItems = ({ todoItems, onDeleteClick }) => {
  return (
    <div className={styles.itemContainer}>
      {todoItems.map((item) => (
        <TodoItem
          onDeleteClick={onDeleteClick}
          key={item.name}
          todoName={item.name}
          todoDate={item.date}
        />
      ))}
    </div>
  );
};
export default TodoItems;
