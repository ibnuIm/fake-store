import React from "react";

const Loading = () => {
  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-gray-100/30 overflow-hidden">
      <div className="flex items-center space-x-2">
        <div className="custom-loader"></div>
      </div>
    </section>
  );
};

export default Loading;
