import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { useCachedData } = vi.hoisted(() => ({
  useCachedData: vi.fn(),
}));

vi.mock("@/lib/query", () => ({ useCachedData }));
vi.mock("./ProductCard", () => ({
  ProductCard: ({ p }: { p: { name: string } }) => <div>{p.name}</div>,
}));

import { Catalogue } from "./Catalogue";
import type { ProductWithRefs } from "@/lib/data";

const categories = [
  { id: "diabetes", division: "human_health", name: "Diabetic care", slug: "diabetes-care" },
  {
    id: "reproductive",
    division: "human_health",
    name: "Sexual and Reproductive Health",
    slug: "reproductive-health",
  },
];

const products = [
  {
    id: "medicine",
    name: "Medicine",
    category_id: "diabetes",
    brand: "Health Pharma",
    short_description: "",
    product_animals: [],
  },
  {
    id: "monitor",
    name: "Monitor",
    category_id: "diabetes",
    brand: "Health Devices",
    short_description: "",
    product_animals: [],
  },
  {
    id: "condom",
    name: "Condom",
    category_id: "reproductive",
    brand: "DKT East Africa",
    short_description: "",
    product_animals: [],
  },
] as unknown as ProductWithRefs[];

describe("Catalogue", () => {
  beforeEach(() => {
    useCachedData.mockImplementation((query: { key: string }) => {
      if (query.key.startsWith("products:")) return { data: products, isLoading: false };
      if (query.key === "categories") return { data: categories };
      return { data: [] };
    });
  });

  it("shows all products initially and scopes brands to the selected human-health category", () => {
    render(<Catalogue division="human_health" />);

    const brandFilter = screen.getByRole("combobox", { name: "Filter by brand" });
    expect(screen.getByRole("button", { name: "All products" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByText(/^(Medicine|Monitor|Condom)$/)).toHaveLength(3);
    expect(within(brandFilter).getAllByRole("option")).toHaveLength(4);

    fireEvent.click(screen.getByRole("button", { name: "Sexual and Reproductive Health" }));

    expect(screen.getByText("Condom")).toBeInTheDocument();
    expect(screen.queryByText("Medicine")).not.toBeInTheDocument();
    expect(within(brandFilter).getAllByRole("option")).toHaveLength(2);
    expect(
      within(brandFilter).getByRole("option", { name: "DKT East Africa" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Diabetic care" }));

    expect(screen.getByText("Medicine")).toBeInTheDocument();
    expect(screen.getByText("Monitor")).toBeInTheDocument();
    expect(screen.queryByText("Condom")).not.toBeInTheDocument();
    expect(within(brandFilter).getAllByRole("option")).toHaveLength(3);
    expect(within(brandFilter).queryByRole("option", { name: "DKT East Africa" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "All products" }));
    expect(screen.getAllByText(/^(Medicine|Monitor|Condom)$/)).toHaveLength(3);
    expect(within(brandFilter).getAllByRole("option")).toHaveLength(4);
  });
});
