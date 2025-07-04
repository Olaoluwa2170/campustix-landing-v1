type DateFormatterType = {
  dateString: string | undefined;
};

const DateFormatter: React.FC<DateFormatterType> = ({ dateString }) => {
  const date = new Date(dateString ?? "");

  const formattedDate = date.toLocaleDateString("en-US", {
    // weekday: "long",
    month: "short",
    day: "numeric",
  });
  return formattedDate;
};

export default DateFormatter;
