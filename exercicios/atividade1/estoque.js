const Produto = {
    nomeDoProduto: "teclado",
    precoUnitario: 200.0,
    quantidade: 20

};

    const valorDeEstoque = (Produto.quantidade*Produto.precoUnitario)

    console.log("Produto:",Produto.nomeDoProduto)
    console.log("preço unitário:",Produto.precoUnitario)
    console.log("quantidade em estoque:", Produto.quantidade)
    console.log("valor do estoque: ", valorDeEstoque)

