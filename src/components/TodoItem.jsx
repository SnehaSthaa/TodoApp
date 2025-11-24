import { TiDelete } from "react-icons/ti";
import "../App.css";
import styles from "./TodoItem.module.css";
function TodoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <>
      <div className={`container text-center ${styles.todoItem}`}>
        <div className="row sn-row ">
          <div className="col-6">{todoName}</div>
          <div className="col-4">{todoDate}</div>
          <div className="col-2">
            <button
              onClick={() => onDeleteClick(todoName)}
              type="button"
              className="btn btn-danger sn-button"
            >
              <TiDelete />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default TodoItem;
