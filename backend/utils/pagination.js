function getPagination(req, totalRecords){
    let {page, limit} = req.query;

    const currentPage = parseInt(page) || 1;
    const limitPerPage = parseInt(limit) || 10;
    const offset = (currentPage - 1) * limitPerPage;
    const totalPages = Math.ceil(totalRecords / limitPerPage);
    
    return {currentPage, limitPerPage, offset, totalPages};
};

module.exports = {getPagination};