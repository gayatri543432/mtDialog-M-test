import { TestBed } from '@angular/core/testing';

import { SppinerServiceService } from './sppiner-service.service';

describe('SppinerServiceService', () => {
  let service: SppinerServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SppinerServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
