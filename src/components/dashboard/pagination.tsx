// "use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  return (
    <Pagination className="ml-auto mr-0 w-auto mt-4">
      <PaginationContent>
        {/* Previous Button */}
        <PaginationItem>
          <Button
            size="icon"
            variant="outline"
            className="h-6 w-6"
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="sr-only">Previous</span>
          </Button>
        </PaginationItem>

        {/* Numbered Buttons */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <PaginationItem key={page}>
            <Button
              size="icon"
              variant={currentPage === page ? "default" : "outline"}
              className="h-6 w-6 text-xs"
              onClick={() => onPageChange(page)}
            >
              {page}
            </Button>
          </PaginationItem>
        ))}

        {/* Next Button */}
        <PaginationItem>
          <Button
            size="icon"
            variant="outline"
            className="h-6 w-6"
            onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="sr-only">Next</span>
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
