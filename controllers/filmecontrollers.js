
let filmes = []; 

const adicionar_filme = (req, res) => {
    const filmeadd = req.body; 
    
    filmeadd.id = Date.now().toString(); 
    
    filmes.push(filmeadd); 
    res.json(filmeadd); 
};


const mostrar_filmes = (req, res) => {
    res.json(filmes); 
};

const atual_lista = (req, res) => {
    const id = req.params.id; 
    const recn_add = req.body; 
    const index = filmes.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: "não encontrado" });
    }

    recn_add.id = id; 
    filmes[index] = recn_add; 
    
    res.json(filmes[index]); 
};

const apagar_filme = (req, res) => {
    const idDaUrl = req.params.id;
    filmes = filmes.filter(f => f.id !== idDaUrl); 
    res.json({ mensagem: "filme deletado" });
};

module.exports = { adicionar: adicionar_filme, mostrar: mostrar_filmes, atualizar: atual_lista, apagar: apagar_filme };