import type { Route } from "./+types/home";
import { CalendarTodo } from "../components/CalendarTodo/CalendarTodo";
import { Sidenav } from "../components/Sidenav/Sidenav";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Calendar & Todo App" },
    { name: "description", content: "A calendar and todo app built with React, jQuery, and Tailwind CSS" },
  ];
}

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidenav />
      <div className="flex-1 overflow-auto">
        <CalendarTodo />
      </div>
    </div>
  );
}
