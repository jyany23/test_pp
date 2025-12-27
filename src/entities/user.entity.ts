import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  nickname: string;

  @Column({ length: 20, default: '6부' })
  level: string; // '에이스부', '1부', '2부', '3부', '4부', '5부', '6부'

  @Column({ name: 'profile_image', nullable: true })
  profileImage: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}