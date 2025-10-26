import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DataService, Ligne, Classe, Horaire } from './data';

describe('DataService', () => {
  let service: DataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DataService]
    });
    service = TestBed.inject(DataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch lignes', () => {
    const mockLignes: Ligne[] = [{ id: '1', name: 'A', distance_km: 10, base_rate_per_km: 2, stops: ['X', 'Y'] }];
    service.getLignes().subscribe(data => {
      expect(data).toEqual(mockLignes);
    });
    const req = httpMock.expectOne('/lignes.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockLignes);
  });

  it('should fetch classes', () => {
    const mockClasses: Classe[] = [{ id: 'eco', name: 'Eco', description: 'desc', multiplier: 1, image: 'eco.png' }];
    service.getClasses().subscribe(data => {
      expect(data).toEqual(mockClasses);
    });
    const req = httpMock.expectOne('/classes.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockClasses);
  });

  it('should fetch horaires', () => {
    const mockHoraires: Horaire[] = [{ city: 'Paris', departures: [{ lineId: '1', time: '10:00' }] }];
    service.getHoraires().subscribe(data => {
      expect(data).toEqual(mockHoraires);
    });
    const req = httpMock.expectOne('/horaires.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockHoraires);
  });
});
