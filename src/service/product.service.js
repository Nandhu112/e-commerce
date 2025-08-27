import { Product } from "../models/product.model.js";

const listProducts = async (page, limit, filter, sort) => {
    const parsedLimit = parseInt(limit, 10);
    const parsedPage = parseInt(page, 10);
    const products = await Product.aggregate([
        {
            $match: filter,
        },
        {
            $facet: {
                metadata: [{ $count: 'totalDocs' }, { $addFields: { currentPage: parsedPage } }],
                docs: [
                    { $sort: sort },
                    { $skip: (parsedPage - 1) * parsedLimit },
                    { $limit: parsedLimit },
                ],
            },
        },
    ]);
    const totalDocs = products[0]?.metadata[0]?.totalDocs || 0;
    const data = products[0]?.docs || [];
    const metaInfo = {
        totalPages: Math.ceil(totalDocs / parsedLimit),
        totalDocs,
        limit: parsedLimit,
        currentPage: parsedPage,
        hasPrevPage: parsedLimit * parsedPage > parsedLimit,
        hasNextPage: parsedLimit * parsedPage < totalDocs,
        prevPage: parsedLimit * parsedPage > parsedLimit ? parsedPage - 1 : null,
        nextPage: parsedLimit * parsedPage < totalDocs ? parsedPage + 1 : null,
    };
    return {
        ...metaInfo,
        data,
    };
};

export default {
    listProducts,
};
