import * as React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { StopCard, StopData } from "./stop-card";
import { AddStopButton } from "./add-stop-button";
import { BudgetSidebar } from "./budget-sidebar";

interface StopListProps {
  stops: StopData[];
  setStops: React.Dispatch<React.SetStateAction<StopData[]>>;
}

export function StopList({ stops, setStops }: StopListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setStops((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={stops.map(s => s.id)}
          strategy={verticalListSortingStrategy}
        >
          {stops.map((stop, index) => (
            <StopCard key={stop.id} stop={stop} index={index} />
          ))}
        </SortableContext>
      </DndContext>
      
      <AddStopButton />
      <div className="mt-4">
        <BudgetSidebar />
      </div>
    </div>
  );
}
