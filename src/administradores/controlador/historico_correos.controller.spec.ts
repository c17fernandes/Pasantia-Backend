import { Test, TestingModule } from '@nestjs/testing';
import { HistoricoCorreosController } from './historico_correos.controller';

describe('HistoricoCorreosController', () => {
  let controller: HistoricoCorreosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HistoricoCorreosController],
    }).compile();

    controller = module.get<HistoricoCorreosController>(HistoricoCorreosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
