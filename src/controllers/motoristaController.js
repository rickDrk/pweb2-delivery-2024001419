import { validationResult } from 'express-validator';

export function criarMotoristaController(service) {
  return async (req, res, next) => {
    const validacao = validationResult(req);

    if (!validacao.isEmpty()) {
      const erros = [];

      for (const erro of validacao.array()) {
        erros.push(erro.msg);
      }

      return res.status(400).render('motoristas/form', {
        titulo: 'Novo Motorista',
        dados: req.body,
        erros
      });
    }

    try {
      await service.criar(req.body);

      req.flash('sucesso', 'Motorista cadastrado com sucesso!');
      res.redirect('/motoristas');
    } catch (erro) {
      if (erro.status && erro.status < 500) {
        return res.status(erro.status).render('motoristas/form', {
          titulo: 'Novo Motorista',
          dados: req.body,
          erros: [erro.message]
        });
      }

      next(erro);
    }
  };
}

export function novoMotoristaController() {
  return (req, res) => {
    res.render('motoristas/form', {
      titulo: 'Novo Motorista',
      dados: {},
      erros: []
    });
  };
}

export function listarMotoristasController(service) {
  return async (req, res, next) => {
    try {
      const motoristas = await service.listar();

      res.render('motoristas/index', {
        titulo: 'Motoristas',
        motoristas
      });
    } catch (erro) {
      next(erro);
    }
  };
}
