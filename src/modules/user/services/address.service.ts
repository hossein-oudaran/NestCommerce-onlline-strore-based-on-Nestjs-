import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  Scope,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserAddressEntity } from "../entity/address.entity";
import { Repository } from "typeorm";
import { UpdateAddressDto, UserAddressDto } from "../dto/address.dto";
import { REQUEST } from "@nestjs/core";
import { UserEntity } from "../entity/user.entity";
import { NotFoundMessage, PublicMessage } from "src/common/enum/messages.enum";
import { Request } from "express";

@Injectable({ scope: Scope.REQUEST })
export class AddressService {
  constructor(
    @InjectRepository(UserAddressEntity)
    private userAddressRepository: Repository<UserAddressEntity>,
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @Inject(REQUEST) private request: Request
  ) {}

  async createAddress(addressDto: UserAddressDto) {
    const {
      address,
      city,
      postal_code,
      province,
      title = "my address",
      isDefault = false,
    } = addressDto;
    const { id: userId } = this.request?.user;
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: { profile: true },
    });

    if (!user || !user.profile)
      throw new BadRequestException(NotFoundMessage.Profile);

    if (isDefault) {
      await this.userAddressRepository.update({ userId }, { isDefault: false });
    }

    const userAddress = this.userAddressRepository.create({
      address,
      city,
      postal_code,
      province,
      title,
      userId,
      profile: user.profile,
      isDefault: isDefault || false,
    });
    await this.userAddressRepository.save(userAddress);

    return {
      message: PublicMessage.CreateAddress,
    };
  }

  async updateAddress(id: number, updateAddressDto: UpdateAddressDto) {
    const { id: userId } = this.request.user;
    const { address, city, postal_code, province, title, isDefault } =
      updateAddressDto;
    let userAddress = await this.userAddressRepository.findOne({
      where: { id, userId },
    });
    if (userAddress) {
      if (address) userAddress.address = address;
      if (city) userAddress.city = city;
      if (postal_code) userAddress.postal_code = postal_code;
      if (province) userAddress.province = province;
      if (title) userAddress.title = title;
      if (isDefault) {
        await this.userAddressRepository.update(
          { userId },
          { isDefault: false }
        );
        userAddress.isDefault = true;
      }
    } else {
      userAddress = this.userAddressRepository.create({
        address,
        city,
        postal_code,
        province,
        title,
        userId,
      });
    }
    userAddress = await this.userAddressRepository.save(userAddress);
    return {
      message: PublicMessage.UpdateAddress,
    };
  }

  async findAddresses() {
    const addresses = await this.userAddressRepository.find({});
    if (!addresses) throw new NotFoundException(NotFoundMessage.Address);
    return addresses;
  }

  async deleteAddress(id: number) {
    const { id: userId } = this.request?.user;
    const address = await this.userAddressRepository.findOne({
      where: { id, userId },
    });

    if (!address) throw new NotFoundException(NotFoundMessage.Address);
    await this.userAddressRepository.delete(id);
    return {
      message: PublicMessage.DeleteAddress,
    };
  }

  async setDefaultAddress(addressId: number) {
  const { id: userId } = this.request.user;

  const address = await this.userAddressRepository.findOne({ where: { id: addressId, userId } });
  if (!address) throw new NotFoundException(NotFoundMessage.Address);

  await this.userAddressRepository.update({ userId }, { isDefault: false });

 
  address.isDefault = true;
  await this.userAddressRepository.save(address);

  return { message: PublicMessage.DefaultAddressUpdated };
}
}
