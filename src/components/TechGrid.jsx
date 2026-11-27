import { toast } from 'react-toastify';
import TechCard from './TechCard';

const TechGrid = ({ technologies, stack, onAdd }) => {
  const handleAdd = (tech) => {
    const alreadyAdded = stack.some((item) => item.id === tech.id);
    if (alreadyAdded) {
      toast.warning(`${tech.name} is already in your stack!`, {
        position: 'top-right',
        autoClose: 2500,
      });
      return;
    }
    onAdd(tech);
    toast.success(`${tech.name} added to your stack!`, {
      position: 'top-right',
      autoClose: 2500,
    });
  };

  return (
    <div
      id="technologies"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
    >
      {technologies.map((tech) => (
        <TechCard
          key={tech.id}
          tech={tech}
          onAdd={handleAdd}
          isAdded={stack.some((item) => item.id === tech.id)}
        />
      ))}
    </div>
  );
};

export default TechGrid;
