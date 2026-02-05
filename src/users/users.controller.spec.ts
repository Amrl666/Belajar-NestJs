import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
    // Reset users array to empty state for each test
    (service as any).users = [];
  });

  it('should return empty array initially', () => {
    expect(controller.findAll()).toEqual([]);
  });

  it('should create a new user', () => {
    const dto = { name: 'Test User', email: 'test@example.com' };
    const result = service.create(dto);
    expect(result).toHaveProperty('id');
    expect(result.name).toBe('Test User');
    expect(service.findAll().length).toBe(1);
  });

  it('should create a user', () => {
    const user = { name: 'Budi', email: 'budi@example.com' };
    const result = controller.create(user);
    expect(result).toHaveProperty('id');
    expect(result.name).toBe('Budi');
    expect(result.email).toBe('budi@example.com');
  });

  it('should delete a user', () => {
    const user = controller.create({ name: 'Ani', email: 'ani@example.com' });
    const deleted = controller.remove(user.id.toString());
    expect(deleted).toEqual({ deleted: true });
    expect(controller.findAll()).toEqual([]);
  });
});
