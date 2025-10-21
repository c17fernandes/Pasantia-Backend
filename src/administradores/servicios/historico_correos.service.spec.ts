import { Test, TestingModule } from '@nestjs/testing';
import { HistoricoCorreosService } from './historico_correos.service';

describe('HistoricoCorreosService', () => {
  let service: HistoricoCorreosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HistoricoCorreosService],
    }).compile();

    service = module.get<HistoricoCorreosService>(HistoricoCorreosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
