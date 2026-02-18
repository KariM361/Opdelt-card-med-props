
import style from './Card.module.scss';
import { CardHeader } from "./CardHeader";
import { CardBody } from "./CardBody";
import { CardFooter } from "./CardFooter";

interface CardProps {
title: string;
  textContent: string;
  footerContent: string;
}

export function Card({title, textContent, footerContent}: CardProps) {
  return <div className={style.card}>
    <CardHeader text={title} />
      <CardBody content={textContent} />
      <CardFooter content={footerContent} />
  </div>;
}
