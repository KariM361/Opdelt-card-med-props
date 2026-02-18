interface CardFooterProps {
  content: string;
}

export function CardFooter({ content }: CardFooterProps) {
  return (
    <div className="cardFooter">{content}</div>
  );
}
