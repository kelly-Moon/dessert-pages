import React from "react";
import { Link, useNavigate } from "react-router-dom";

const MenuList = () => {
  const navigate = useNavigate();
  return (
    <section id="menuListType">
      <h1>MenuList</h1>
      <Link to="/menu/cake">케이크 메뉴 더 알아보기</Link>
      <button onClick={() => navigate("/menu/cake")}>더 보기</button>
    </section>
  );
};

export default MenuList;
