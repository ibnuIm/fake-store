import { Children } from "react";

const EachUtils = ({ render, of }) => {
  return <>{Children.toArray(of.map((item, index) => render(item, index)))}</>;
};

export default EachUtils;
