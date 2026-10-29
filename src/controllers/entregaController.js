import { validationResult } from 'express-validator';

export function novaEntregaController() {
  return (req, res) => {
    res.render('entregas/form', {
      titulo: 'Nova Entrega',
      dados: {},
      erros: []
    });
  };
}

export function listarEntregasController(service) {
  return async (req, res, next) => {
    try {
      const entregas = await service.listar(req.query.status);

      res.render('entregas/index', {
        titulo: 'Entregas',
        entregas,
        statusSelecionado: req.query.status || ''
      });
    } catch (erro) {
      next(erro);
    }
  };
}
export function criarEntregaController(service) {
  return async (req, res, next) => {
    const erros = validationResult(req);

    if (!erros.isEmpty()) {
      return res.status(400).render('entregas/form', {
        titulo: 'Nova Entrega',
        dados: req.body,
        erros: erros.array().map(erro => erro.msg)
      });
    }

    try {
      const entrega = await service.criar(req.body);

      req.flash('sucesso', 'Entrega criada com sucesso!');
      return res.redirect(`/entregas/${entrega.id}`);
    } catch (erro) {
      if (erro.status && erro.status < 500) {
        return res.status(erro.status).render('entregas/form', {
          titulo: 'Nova Entrega',
          dados: req.body,
          erros: [erro.message]
        });
      }

      next(erro);
    }
  };
}

export function buscarEntregaController(service, motoristaService) {
  return async (req, res, next) => {
    try {
      const entrega = await service.buscarPorId(req.params.id);
      const motoristas = await motoristaService.listar();

      res.render('entregas/detalhe', {
        titulo: 'Detalhes da Entrega',
        entrega,
        motoristas
      });
    } catch (erro) {
      next(erro);
    }
  };
}

export function avancarEntregaController(service) {
  return async (req, res, next) => {
    try {
      await service.avancar(req.params.id);

      req.flash('sucesso', 'Status atualizado com sucesso!');
      res.redirect(`/entregas/${req.params.id}`);
    } catch (erro) {
      if (erro.status && erro.status < 500) {
        req.flash('erro', erro.message);
        return res.redirect(`/entregas/${req.params.id}`);
      }

      next(erro);
    }
  };
}

export function cancelarEntregaController(service) {
  return async (req, res, next) => {
    try {
      await service.cancelar(req.params.id);

      req.flash('sucesso', 'Entrega cancelada com sucesso!');
      res.redirect(`/entregas/${req.params.id}`);
    } catch (erro) {
      if (erro.status && erro.status < 500) {
        req.flash('erro', erro.message);
        return res.redirect(`/entregas/${req.params.id}`);
      }

      next(erro);
    }
  };
}

export function atribuirMotoristaController(service) {
  return async (req, res, next) => {
    try {
      await service.atribuirMotorista(
        req.params.id,
        req.body.motoristaId
      );

      req.flash('sucesso', 'Motorista atribuído com sucesso!');
      res.redirect(`/entregas/${req.params.id}`);
    } catch (erro) {
      if (erro.status && erro.status < 500) {
        req.flash('erro', erro.message);
        return res.redirect(`/entregas/${req.params.id}`);
      }

      next(erro);
    }
  };
}

