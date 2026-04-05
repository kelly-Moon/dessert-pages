import React from "react";
import MenuList from "../components/sections/MenuList";
import Image from "../components/common/Image";
import ImageText from "../components/common/ImageText";
import { imageTextData } from "../data/imageTextData";
const Menu = () => {
  return (
    <>
      <MenuList />
      <ImageText data={imageTextData} />
    </>
  );
};

export default Menu;
