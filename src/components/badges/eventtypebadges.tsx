import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';

const Eventtypebadges = ({
    type,
}: {
    type: string;
}) => {
  return (
    <Badge
      variant={"secondary"}
      className={cn("hover:bg-primary", {
        "bg-green-200": type.toLowerCase().includes("religious"),
        "bg-blue-200": type.toLowerCase().includes("party"),
        "bg-red-200": type.toLowerCase().includes("charity"),
        "bg-yellow-200": type.toLowerCase().includes("outdoor"),
        "bg-purple-200": type.toLowerCase().includes("health"),
        "bg-orange-200": type.toLowerCase().includes("festival"),
      })}
    >
      {" "}
      {type}
    </Badge>
  );
}

export default Eventtypebadges
