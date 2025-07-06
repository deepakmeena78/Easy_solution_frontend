import axios from "axios";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const ISMULTIPLE_SELECT = true;

const CategorySelector = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [selectedCategories, setSelectedCategories] = useState(
        searchParams.get("categories")?.split(",") || []
    );
    const [categories, setCategories] = useState([]);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                "https://server-easy-solution-2.onrender.com/category/category-get"
            );
            console.log("Server Response:", response.data);

            if (response.status === 200) {
                setCategories(response.data.result || []);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        const newSearchParams = new URLSearchParams(window.location.search);
        if (selectedCategories.length > 0) {
            newSearchParams.set("categories", selectedCategories.join(","));
        } else {
            newSearchParams.delete("categories");
        }
        setSearchParams(newSearchParams, { replace: true });
    }, [selectedCategories, setSearchParams]);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category) // Remove unchecked category
                : ISMULTIPLE_SELECT
                    ? [...prev, category] // Add category in multi-select mode
                    : [category] // Replace in single-select mode
        );
    };

    return (
        <div className="p-4 bg-white rounded-lg shadow-md mb-2 border">
            <h2 className="text-lg font-semibold mb-3">Select Categories</h2>
            <div className="flex flex-col space-y-2">
                {categories.map((category) => (
                    <label
                        key={category?._id}
                        className="flex items-center space-x-2 p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition cursor-pointer"
                    >
                        <input
                            type="checkbox"
                            checked={selectedCategories.includes(category?._id)}
                            onChange={() => handleCategoryChange(category?._id)}
                            className="accent-blue-500"
                        />
                        <span className="text-gray-700">{category?.category}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default CategorySelector;
