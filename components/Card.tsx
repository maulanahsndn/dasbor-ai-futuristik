import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  icon: ReactNode;
  title: string;
  colSpan?: string;
  id?: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  icon,
  title,
  colSpan = "lg:col-span-1",
  id,
  className = "",
}) => {
  return (
    <div
      id={id}
      className={`
        bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 
        transition-all duration-500 ease-out 
        hover:[transform:perspective(1000px)_rotateX(-2deg)_rotateY(4deg)_scale(1.03)]
        hover:shadow-2xl hover:shadow-black/40
        relative overflow-hidden group ${colSpan} ${className}
      `}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-800/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
            {icon}
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Card;
