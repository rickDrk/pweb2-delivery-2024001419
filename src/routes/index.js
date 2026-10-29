import express from 'express';
import { body } from 'express-validator';
import { EntregaRepository } from '../repositories/entregaRepository.js';
import { MotoristaRepository } from '../repositories/motoristaRepository.js';
import { EntregaService } from '../services/entregaService.js';
import { MotoristaService } from '../services/motoristaService.js';
import {
  criarEntregaController,
  novaEntregaController,
  listarEntregasController,
  buscarEntregaController,
  avancarEntregaController,
  cancelarEntregaController,
  atribuirMotoristaController,
} from '../controllers/entregaController.js';
import {
  criarMotoristaController,
  listarMotoristasController,
  novoMotoristaController,
} from '../controllers/motoristaController.js';

/**
 * Composition root
 * 
 */
export function criarRotas() {
  const router = express.Router();
  const entregaRepository = new EntregaRepository();
  const motoristaRepository = new MotoristaRepository();
  const entregaService = new EntregaService(entregaRepository, motoristaRepository);
  const motoristaService = new MotoristaService(motoristaRepository, entregaRepository);

  //validação com o express-validaiton

  const validarEntrega = [
    body('descricao').trim().notEmpty()
      .withMessage('Descrição é obrigatória'),
    body('origem').trim().notEmpty()
      .withMessage('Origem é obrigatória'),
    body('destino').trim().notEmpty()
      .withMessage('Destino é obrigatório')
  ];
  const validarMotorista = [
    body('nome').trim().notEmpty()
      .withMessage('Nome é obrigatório'),
    body('cpf').trim().notEmpty()
      .withMessage('CPF é obrigatório')
  ];

  router.get('/entregas', listarEntregasController(entregaService));
  router.get('/entregas/nova', novaEntregaController());
  router.post('/entregas',validarEntrega,criarEntregaController(entregaService));
  router.get('/entregas/:id',buscarEntregaController(entregaService, motoristaService));
  router.patch('/entregas/:id/avancar',avancarEntregaController(entregaService));
  router.patch('/entregas/:id/cancelar',cancelarEntregaController(entregaService));
  router.patch('/entregas/:id/atribuir',atribuirMotoristaController(entregaService));
  router.get('/motoristas',listarMotoristasController(motoristaService));
  router.get('/motoristas/novo',novoMotoristaController());
  router.post('/motoristas',validarMotorista,criarMotoristaController(motoristaService));

  return router;
}
