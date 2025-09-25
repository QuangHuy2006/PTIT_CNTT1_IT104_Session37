import { useDispatch, useSelector } from "react-redux";
import { addStudent} from "../redux/slice/student.slice";
import { Button, Modal } from "antd";
import { useState } from "react";
import { getInputValue } from "../redux/slice/form.slice";
export default function StudentHeader() {
  const value = useSelector((state) => state.form);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    dispatch(addStudent({name: value.name, age: value.age, grade: value.grade}));
    console.log(value.name);
    
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      <div>
        <h2 className="title">🎓 Student Manager</h2>
        <Button className="btn btn-add" onClick={showModal}>
          ADD STUDENT
        </Button>
      </div>
      <Modal
        title="Add Student"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <fieldset>
          <legend>Name</legend>
          <input
            type="text"
            style={{
              display: "flex",
              width: "95%",
              padding: "4px",
              borderRadius: "5px",
            }}
            onChange={(e) =>
              dispatch(getInputValue({ field: "name", value: e.target.value }))
            }
          />
        </fieldset>
        <fieldset>
          <legend>Age</legend>
          <input
            type="number"
            style={{
              display: "flex",
              width: "95%",
              padding: "4px",
              borderRadius: "5px",
            }}
            onChange={(e) =>
              dispatch(getInputValue({ field: "age", value: e.target.value }))
            }
          />
        </fieldset>
        <fieldset>
          <legend>Grade</legend>
          <input
            type="text"
            style={{
              display: "flex",
              width: "95%",
              padding: "4px",
              borderRadius: "5px",
            }}
            onChange={(e) =>
              dispatch(getInputValue({ field: "grade", value: e.target.value }))
            }
          />
        </fieldset>
      </Modal>
    </>
  );
}
