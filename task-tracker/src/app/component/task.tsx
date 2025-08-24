type TaskProps = {
  id: Number,
  name: String,
  done: 'Y' | 'N',
  onToggle: () => void
};


export default function Task({id, name, done, onToggle}: TaskProps) {
  return (
    <>
      <div id={id.toString()}>
        <h1>{name}</h1>
        <input type="checkbox"
               name="done"
               id="doneCbox"
               checked={done === 'Y'}
               onChange={onToggle}
        />
        <button>Remove</button>
        <button>Edit</button>
      </div>
    </>
  );
}